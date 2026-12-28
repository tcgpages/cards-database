import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチミル" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "星が 輝く 夜に 眠った 子どもたちを 連れ去ると 言われ 制裁の魔女 とも 呼ばれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴチム" },

	attacks: [
		{
			name: { ja: "あまえごえ" },
			cost: ["Psychic"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、そのカードのオモテを見てから、相手の山札にもどして切る。" },
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "30×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568743 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [575],
}

export default card
