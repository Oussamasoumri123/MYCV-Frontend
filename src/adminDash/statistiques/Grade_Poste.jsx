import React, { useEffect, useState, useRef } from 'react';
import Chart from 'chart.js/auto';
import axios from "../../httpCommon";

const Grade_Poste = () => {
    const chartRef = useRef(null);
    const [listOfProfiles, setListOfProfiles] = useState([]);
    const [listOfGrades, setListOfGrades] = useState([]);

    const fetchProfiles = async () => {
        try {
            const response = await axios.post('/profil/getProfiles');
            if (response.status === 200) {
                setListOfProfiles(response.data.profiles);
            } else {
                setListOfProfiles([]);
            }
        } catch (err) {
            console.error('Error:', err);
            alert("Aucun profil avec les filtres indiqué");
        }
    };

    const fetchGrades = async () => {
        try {
            const response = await axios.get('/grade/getAllGradesName');
            if (response.status === 200) {
                setListOfGrades(response.data.message);
            } else {
                setListOfGrades([]);
            }
        } catch (err) {
            console.error('Error:', err);
            alert("Aucun profil avec les filtres indiqué");
        }
    };

    useEffect(() => {
        fetchProfiles();
        fetchGrades();
    }, []);

    useEffect(() => {
        if (listOfProfiles.length > 0) {
            // Prétraitement des données
            const gradePosteCounts = {};
            const posteGrades = {}; // Pour associer chaque poste à ses grades correspondants
            const allGrades = new Set(); // Ensemble pour stocker tous les grades
            const totalProfiles = listOfProfiles.length;
    
            listOfProfiles.forEach(profile => {
                const grade = profile.grade ? profile.grade.gradeName : "Unknown";
                const poste = profile.poste ? profile.poste.name : "Unknown";
                
                // Ajouter le poste à tous les grades
                if (grade !== "Unknown" && poste !== "Unknown") {
                    allGrades.add(grade);
        
                    if (!gradePosteCounts[grade]) {
                        gradePosteCounts[grade] = {};
                    }
                    if (!gradePosteCounts[grade][poste]) {
                        gradePosteCounts[grade][poste] = 0;
                    }
                    gradePosteCounts[grade][poste]++;
                    if (!posteGrades[poste]) {
                        posteGrades[poste] = [];
                    }
                    posteGrades[poste].push(grade);
                }
            });
    
            // Ajouter tous les grades à chaque poste qui n'en a qu'un
            Object.keys(posteGrades).forEach(poste => {
                const grades = posteGrades[poste];
                if (grades.length === 1) {
                    const grade = grades[0];
                    allGrades.forEach(g => {
                        if (!gradePosteCounts[g][poste]) {
                            gradePosteCounts[g][poste] = 0;
                        }
                    });
                }
            });
    
            // Calcul des pourcentages pour chaque poste et chaque grade
            const percentages = {};
            Object.keys(gradePosteCounts).forEach(grade => {
                percentages[grade] = {};
                Object.keys(gradePosteCounts[grade]).forEach(poste => {
                    const count = gradePosteCounts[grade][poste];
                    percentages[grade][poste] = (count / totalProfiles) * 100;
                });
            });
    
            // Construction du graphique
          const colorPalette = ['#A8C5DA', '#a1e3cb', '#95a4fc', '#fca595', '#fcb95a', '#a595fc', '#93A84C', '#5afcb9', '#5a95fc', '#fc5a95', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a'];
            const uniquePostes = Object.keys(posteGrades);
            const datasets = [...allGrades].map((grade, index) => {
                const data = uniquePostes.map(poste => percentages[grade][poste] || 0);
                const backgroundColor = colorPalette[index % colorPalette.length];
                return {
                    label: grade,
                    data: data,
                    backgroundColor: backgroundColor,
                    borderColor: 'rgba(109, 130, 39)',
                    borderWidth: 1
                };
            });
    
            // Destruction du graphique existant
            const ctx = chartRef.current.getContext('2d');
            if (chartRef.current.chart) {
                chartRef.current.chart.destroy();
            }
    
            // Création du graphique
            chartRef.current.chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: uniquePostes,
                    datasets: datasets
                },
                options: {
                    indexAxis: 'y',
                    scales: {
                        x: {
                            stacked: true,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        },
                        y: {
                            stacked: true
                        }
                    }
                }
            });
        }
    }, [listOfProfiles]);
    

    return (
        <div>
            <canvas ref={chartRef}></canvas>
        </div>
    );
};

export default Grade_Poste;
