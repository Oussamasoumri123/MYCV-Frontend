import { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import axios from "../../httpCommon";

const Grade_NbExperience = () => {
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
        if (listOfProfiles.length > 0) {
            // Prétraitement des données
            const data = {};
            listOfProfiles.forEach(profile => {
                if (profile.grade && profile.grade.gradeName) {
                    const grade = profile.grade.gradeName;
                    const yearsOfExperience = parseInt(profile?.poste?.years);
                    if (!data[grade]) {
                        data[grade] = [];
                    }
                    data[grade].push(yearsOfExperience);
                }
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
                    labels: Object.keys(data),
                    datasets: [{
                        label: 'Années d\'expérience par Grade',
                        data: Object.values(data).map(years => years.reduce((a, b) => a + b, 0) / years.length),
                        backgroundColor: '#a1e3cb',
                        borderColor: '#6bab94',
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: {
                        x: {
                            beginAtZero: true
                        }
                    }
                }
            });
    
            setMyChart(newChart);
        }
    }, [listOfProfiles]);
    

    return (
        <div>
            <canvas ref={chartRef} height="140"></canvas>
        </div>
    );
};

export default Grade_NbExperience;
