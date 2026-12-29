import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "マグマラシ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "からだを おおう けがわは ぜったいに もえたりしない。 どんな ほのおこうげきも へいきだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒノアラシ" },

	attacks: [
		{
			name: { ja: "ほのお" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670008,
				tcgplayer: 608250,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670008 },
		},
	],
	rarity: "Common",
	dexId: [156],
}

export default card
