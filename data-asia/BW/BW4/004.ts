import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "湿地帯に 生える 木に巻きつき 甘い香りの だ液で 獲物を 誘き寄せては ひとくちで 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ゆうわくどく" },
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンをどくにする。" },
		},
		{
			name: { ja: "スピットブロー" },
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンと、ついているすべてのカードを、相手の手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569237,
				tcgplayer: 601365,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [455],
}

export default card
