import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "トレーナーを 守るためなら サイコパワーを 使いきり 小さな ブラックホールを 作り出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "サイコミラージュ" },
			effect: {
				ja: "このポケモンがいるかぎり、自分の超ポケモンについている「基本超エネルギー」は、それぞれ超エネルギー2個ぶんとしてはたらく。この効果は、この特性を持つポケモンが何匹いても、重ならない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マインドショック" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604799,
				cardmarket: 568213,
			},
		},
	],
	rarity: "None",
	dexId: [282],
}

export default card
