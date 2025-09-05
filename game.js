function shootEnemy(enemy) { 
    if (enemy.health > 0) { 
        enemy.health -= 10; 
        console.log('Enemy health: ' + enemy.health); 
        if (enemy.health <= 0) { 
            console.log('Enemy defeated!'); 
        } 
    } else { 
        console.log('Enemy already defeated!'); 
    } 
}
