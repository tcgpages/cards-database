import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "アグノム" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "いしのかみ と よばれている。 みずうみの そこで ねむりつづけ せかいの バランスを とっている。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ダウナーマテリアル" },
			effect: {
				ja: "自分の場に「ユクシー」「エムリット」がいるなら、相手の「たねポケモン」全員のワザエネルギーは、それぞれ無エネルギー1個ぶんずつ多くなる。すでに別のポケモンの「ダウナーマテリアル」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "バインドパルス" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、相手プレイヤーは、手札から特殊エネルギーを出してつけることができない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699067,
				tcgplayer: 605813,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699067,
				tcgplayer: 605813,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [482],
}

export default card
