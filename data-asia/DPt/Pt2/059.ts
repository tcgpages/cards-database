import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "キバニア" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Darkness"],
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "こわいかお" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えず、にげるもできない。" },
		},
		{
			name: { ja: "うずしお" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678139,
				tcgplayer: 607145,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678139,
				tcgplayer: 607145,
			},
		},
	],
	rarity: "Common",
	dexId: [318],
}

export default card
