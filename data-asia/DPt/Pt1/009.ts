import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "サボネア" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ふいうち" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "自分に悪エネルギーがついているなら、10ダメージを追加。" },
		},
		{
			name: { ja: "はりをとばす" },
			cost: ["Grass"],
			effect: {
				ja: "コインを2回投げ、オモテの数ぶん相手のポケモンを選ぶ。その後、選んだポケモン全員に、それぞれ10ダメージ。（同じポケモンを2回選んでも、与えるダメージは10ダメージ。）",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678591,
				tcgplayer: 607019,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678591,
				tcgplayer: 607019,
			},
		},
	],
	rarity: "Common",
	dexId: [331],
}

export default card
