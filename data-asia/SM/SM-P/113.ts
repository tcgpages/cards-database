import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ガオガエン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],

	description: { ja: "粗暴で 身勝手な 性格。 気分が 乗らなければ トレーナーの 命令も 平気で 無視するぞ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニャヒート" },

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "DDラリアット" },
			damage: "100×",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×100ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598190,
				cardmarket: 468959,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [727],
}

export default card
