import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ゲッコウガ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "水を 圧縮して 手裏剣を 作り出す。 高速回転させて 飛ばすと 金属も 真っ二つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゲコガシラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "みずしゅりけん" },
			effect: { ja: "自分の手札から水エネルギーを1枚選び、トラッシュする。その後、相手のポケモンを1匹選び、ダメカンを3個のせる。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "かすみぎり" },
			damage: 50,
			cost: ["Water"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564511 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564511,
				tcgplayer: 603099,
			},
		},
	],
	rarity: "Rare",
	dexId: [658],
}

export default card
