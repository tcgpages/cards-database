import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "うまれたときから いつも もっている ホネを じざいに つかいこなす。 せいかくは きょうぼうだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },
	level: 30,

	attacks: [
		{
			name: { ja: "おもいほね" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、自分は「おもいほね」を使えない。" },
		},
		{
			name: { ja: "ボーンラッシュ" },
			damage: "50×",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698494,
				tcgplayer: 606911,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698494,
				tcgplayer: 606911,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [105],
}

export default card
