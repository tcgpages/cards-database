import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ホエルコ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ボールの ように はずんで あそぶ。 たくさん かいすいを のみこむ ほど たかく はずむ ように なるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルショット" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれ20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "なみのり" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668807,
				tcgplayer: 608398,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668807 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668807 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668807 },
		},
	],
	rarity: "Common",
	dexId: [320],
}

export default card
