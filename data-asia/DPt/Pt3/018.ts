import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },
	level: 54,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかのほのお" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。相手のバトルポケモンをやけどとこんらんにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ファイヤーアロー" },
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "かえんだま" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の炎エネルギーを1個、自分のベンチポケモンにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677547,
				tcgplayer: 607404,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677547 },
		},
	],
	rarity: "Holo Rare",
	dexId: [467],
}

export default card
