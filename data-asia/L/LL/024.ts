import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },

	attacks: [
		{
			name: { ja: "あなをほる" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "サンドインパクト" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている闘エネルギーの数ぶんコインを投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668958,
				tcgplayer: 608643,
			},
		},
	],
	rarity: "Rare",
	dexId: [51],
}

export default card
