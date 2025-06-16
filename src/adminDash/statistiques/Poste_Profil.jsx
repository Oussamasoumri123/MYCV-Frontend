import React, { useEffect, useState, useRef } from 'react';
import Chart from 'chart.js/auto';

import 'chartjs-plugin-datalabels';
import axios from "../../httpCommon";

const Grade_Poste = () => {
    const chartRef = useRef(null);
    const [listOfProfiles, setListOfProfiles] = useState([]);
    const [listOfGrades, setListOfGrades] = useState([]);
    const [myChart, setMyChart] = useState(null);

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
        if (listOfProfiles.length > 0 && chartRef.current) {
            console.log(listOfProfiles)
            // Prétraitement des données
            const postCounts = {};
            const totalProfiles = listOfProfiles.length;
            listOfProfiles.forEach(profile => {
                const post = profile.poste ? profile.poste.name : "Unknown";
                if (post !== "Unknown") {
                    if (!postCounts[post]) {
                        postCounts[post] = 0;
                    }
                    postCounts[post]++;
                }
            });
    
            // Calcul des pourcentages
            const postPercentages = {};
            Object.keys(postCounts).forEach(post => {
                postPercentages[post] = (postCounts[post] / totalProfiles) * 100;
            });
    
            // Destruction du graphique existant
            if (myChart) {
                myChart.destroy();
            }
    
            // Création du graphique
            const ctx = chartRef.current.getContext('2d');
            const newChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(postPercentages),
                    datasets: [{
                        label: 'Percentage of Collaborators',
                        data: Object.values(postPercentages),
                        backgroundColor: '#E3CBFF',
                        borderColor: '#8B5CF6',
                        borderWidth: 1
                    }]
                },
                options: {
                    indexAxis: 'y',
                    scales: {
                        x: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + '%';
                                }
                            }
                        }
                    },
                    plugins: {
                        datalabels: {
                            formatter: (value, ctx) => {
                                const label = ctx.chart.data.labels[ctx.dataIndex];
                                const percentage = value.toFixed(2) + '%';
                                return label + ' - ' + percentage;
                            }
                        }
                    }
                }
            });
    
            setMyChart(newChart);
        }
    }, [listOfProfiles]);
    
    
    
    

    return (
        <div>
            <canvas ref={chartRef}></canvas>
        </div>
    );
};

export default Grade_Poste;
