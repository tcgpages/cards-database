import { Card } from "../../../interfaces"
import Set from "../SVOD"

const card: Card = {
	set: Set,
	name: { ja: "ダイゴのメタング" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "２匹の ダンバルが 合体した。 ２つの 脳みそが 連結したので サイコパワーは より 強くなった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダイゴのダンバル" },

	attacks: [
		{
			name: { ja: "メタルスラッシュ" },
			damage: 70,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812465,
				tcgplayer: 619279,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [375],
}

export default card
