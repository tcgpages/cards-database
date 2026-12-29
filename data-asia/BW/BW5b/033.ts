import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "スカタンク" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "しっぽの 先から ひどい においの 液体を 飛ばして 攻撃するが 上から ねらわれると とまどう。" },
	stage: "Stage1",
	evolveFrom: { ja: "スカンプー" },

	attacks: [
		{
			name: { ja: "どくえんまく" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをどくにする。次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 80,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569107,
				tcgplayer: 601543,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569107,
				tcgplayer: 601543,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [435],
}

export default card
