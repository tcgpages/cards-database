import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "エテボースG" },
	illustrator: "Makoto Imai",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "テールコード" },
			cost: ["Colorless"],
			effect: { ja: "相手のエネルギーを1個、相手の別のポケモンにつけ替える。（相手のポケモンが1匹なら、このワザは失敗。）" },
		},
		{
			name: { ja: "ぬきうちアタック" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手にエネルギーがついているなら、このワザのダメージは「20」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678155,
				tcgplayer: 607182,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678155,
				tcgplayer: 607182,
			},
		},
	],
	rarity: "Rare",
	dexId: [424],
	suffix: "SP",
}

export default card
