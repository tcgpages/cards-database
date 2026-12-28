import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "くうきをも きりさく パンチ。 だが 3ぷんかん こうげきすると ひとやすみ したくなるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みきり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "スカイアッパー" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669085 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669085,
				tcgplayer: 611141,
			},
		},
	],
	rarity: "None",
	dexId: [107],
}

export default card
