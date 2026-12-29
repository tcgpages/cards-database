import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },
	level: 40,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しんかガス" },
			effect: {
				ja: "自分の番に、このカードを手札から出してバトルポケモンを進化させたとき、1回使える。相手のバトルポケモンを1匹選ぶ。次の相手の番、そのポケモンが使うワザは失敗。（そのポケモンがバトル場をはなれたなら、この効果はなくなる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "どくのツメ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
		{
			name: { ja: "ごうだつ" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手についている「トレーナー」を、すべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690623,
				tcgplayer: 608220,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690623,
				tcgplayer: 608220,
			},
		},
	],
	rarity: "Rare",
	dexId: [435],
}

export default card
