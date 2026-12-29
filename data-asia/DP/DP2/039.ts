import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ユキワラシ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "ユキワラシの すみついた いえは おかねもちになるという いいつたえが ゆきぐにには のこっている。" },
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ゆきのたま" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699033,
				tcgplayer: 605785,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699033,
				tcgplayer: 605785,
			},
		},
	],
	rarity: "Common",
	dexId: [361],
}

export default card
