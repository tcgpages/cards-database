import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ゲンシグラードンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Fighting"],
	stage: "MEGA",
	evolveFrom: { ja: "グラードンEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）マックス" },
			effect: { ja: "このポケモンになったとき、このポケモンのHPをすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガイアボルケーノ" },
			damage: "100+",
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、100ダメージを追加。その後、そのスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563606 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563606 },
		},
	],
	rarity: "Secret Rare",
	dexId: [383],
}

export default card
