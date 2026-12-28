import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユキワラシ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "大きな 葉っぱの 下に 数匹の ユキワラシが 集まり 仲良く 暮らしているという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こなゆき" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567528,
				tcgplayer: 602773,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567528,
				tcgplayer: 602773,
			},
		},
	],
	rarity: "Common",
	dexId: [361],
}

export default card
