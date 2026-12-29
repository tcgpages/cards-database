import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },
	level: 50,

	attacks: [
		{
			name: { ja: "みずのはどう" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "れんぞくクラッシュ" },
			damage: 70,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数ぶんのエネルギーを、相手からトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676158,
				tcgplayer: 607702,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676158,
				tcgplayer: 607702,
			},
		},
	],
	rarity: "Rare",
	dexId: [279],
}

export default card
