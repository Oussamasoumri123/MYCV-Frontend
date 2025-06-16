import React, { useEffect, useState, useRef } from 'react';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import axios from "../../httpCommon";
const Grade_Profils = () => {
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
    console.log(listOfProfiles)

  useEffect(() => {
    if (listOfProfiles.length > 0) {
      const gradeCounts = {};
      const totalProfiles = listOfProfiles.length;

      // Count the number of profiles by grade
      listOfProfiles.forEach(profile => {
        const grade = profile.grade ? profile.grade.gradeName : "";
        if (grade !== "") {
          if (!gradeCounts[grade]) {
            gradeCounts[grade] = 0;
          }
          gradeCounts[grade]++;
        }
      });

      // Calculate the percentages
      const gradePercentages = {};
      Object.keys(gradeCounts).forEach(grade => {
        gradePercentages[grade] = (gradeCounts[grade] / totalProfiles) * 100;
      });

      // Construct the doughnut chart
      const ctx = chartRef.current.getContext('2d');
      if (chartRef.current.chart) {
        chartRef.current.chart.destroy();
      }
      const colorPalette = ['#A8C5DA', '#93A84C', '#a1e3cb', '#95a4fc', '#fca595', '#fcb95a', '#a595fc', '#5afcb9', '#5a95fc', '#fc5a95', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a', '#fc5a5a', '#5afc95', '#5afc5a', '#fc955a'];

      chartRef.current.chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: Object.keys(gradePercentages),
          datasets: [{
            label: 'Percentage of Profiles',
            data: Object.values(gradePercentages),
            backgroundColor: colorPalette,
            borderWidth: 0, // Set border width to 0 to remove the border
            borderRadius: 6 // Add rounded corners to the chunks
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutoutPercentage: 70, // Adjust this to control the doughnut thickness
          spacing: 4, // Adjust this to control the space between the chunks
          plugins: {
            datalabels: {
              color: '#fff',
              formatter: (value, context) => {
                return `${value.toFixed(1)}%`;
              }
            }
          }
        },
        plugins: [ChartDataLabels]
      });
    }
  }, [listOfProfiles]);


  return (
        <div> {/* Définir la largeur du conteneur */}
        <canvas ref={chartRef} style={{ height: '240px' }}></canvas> {/* Définir la largeur du canevas à 100% */}
    </div>
    );
};

export default Grade_Profils;
