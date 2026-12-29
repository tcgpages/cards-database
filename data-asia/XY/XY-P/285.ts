import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オーロット" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "根っこを 神経の かわりにして 森の 木を 操る。 体に 住みついた ポケモンには 親切。" },
	stage: "Stage1",
	evolveFrom: { ja: "ボクレー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふあんのタネ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のたねポケモンが使うワザに必要なエネルギーは、無エネルギー1個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジープレス" },
			damage: "70+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602189,
				cardmarket: 554143,
			},
		},
	],
	rarity: "Promo",
	dexId: [709],
}

export default card
