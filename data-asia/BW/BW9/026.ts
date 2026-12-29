import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "魂の 道標と いわれる。 フワンテを 持っていた こどもは 突然 消えて いなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶきみなかぜ" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "かぜふんしゃ" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、40ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567538,
				tcgplayer: 602718,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567538,
				tcgplayer: 602718,
			},
		},
	],
	rarity: "Common",
	dexId: [425],
}

export default card
