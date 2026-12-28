import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "キングドラ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "どんな 生き物も 降りられない 深い 海の底で 眠りながら 力を 蓄えている という。" },
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },

	attacks: [
		{
			name: { ja: "ひきさく" },
			damage: 30,
			cost: ["Water"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
		{
			name: { ja: "たつまき" },
			damage: 70,
			cost: ["Water", "Lightning"],
			effect: { ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563806,
				tcgplayer: 603759,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563806,
				tcgplayer: 603759,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [230],
}

export default card
