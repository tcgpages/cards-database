import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "おおむかしの ドーミラーは かがみのように はんしゃしていたと かんがえる けんきゅうかも いる。" },
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			damage: 10,
			cost: ["Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675973 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675973,
				tcgplayer: 609411,
			},
		},
	],
	rarity: "None",
	dexId: [436],
}

export default card
