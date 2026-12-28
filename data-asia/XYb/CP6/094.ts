import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウEX" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "アイアンテール" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "オーバースパーク" },
			damage: "50×",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、トラッシュした枚数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562550,
				tcgplayer: 606145,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [25],
}

export default card
