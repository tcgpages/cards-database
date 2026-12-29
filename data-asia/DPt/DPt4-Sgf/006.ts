import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "うまれたばかりでは たつのがやっと。 だが はしるほどに あしこしは きたえられて そくどが ましていく。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ふみつけ" },
			damage: "10+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675987 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675987,
				tcgplayer: 609391,
			},
		},
	],
	rarity: "None",
	dexId: [77],
}

export default card
