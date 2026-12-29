import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "うでに はえた はっぱは たいぼくも すっぱり きりたおす きれあじ。 みつりんの たたかいでは むてき。" },
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	level: 59,

	attacks: [
		{
			name: { ja: "リーフサプライ" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "のぞむなら、自分の手札の基本エネルギーを1枚、自分のポケモンにつけてよい。" },
		},
		{
			name: { ja: "デュアルカッター" },
			damage: "70×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675985 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675985,
				tcgplayer: 609389,
			},
		},
	],
	rarity: "None",
	dexId: [254],
}

export default card
