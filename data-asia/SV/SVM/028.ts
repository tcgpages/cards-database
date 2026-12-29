import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Oswaldo KATO",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "すごい 知性と ひらめきを 持っている。 どんなときも あわてず 騒がず のんびりとしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "みずにながす" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを2個選び、相手の手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801255,
				tcgplayer: 630182,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [199],
}

export default card
