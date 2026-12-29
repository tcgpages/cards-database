import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "やさしい こころの もちぬし。 めったに あらそわないため たくさん つかまえられ かずが へった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "こおりのやいば" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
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
				cardmarket: 669935,
				tcgplayer: 608023,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669935 },
		},
	],
	rarity: "Rare",
	dexId: [131],
}

export default card
