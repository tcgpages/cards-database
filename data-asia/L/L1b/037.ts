import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "クロバット" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴルバット" },

	attacks: [
		{
			name: { ja: "バッドポイズン" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメカンの数は4個になる。" },
		},
		{
			name: { ja: "ちょくげきひこう" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670030,
				tcgplayer: 608272,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670030 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [169],
	suffix: "Prime",
}

export default card
