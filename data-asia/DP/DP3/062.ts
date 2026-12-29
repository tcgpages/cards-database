import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ネイティ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "サボテンの つぼみや トゲを きように よけながら ついばむ。 とびはねるようにして いどうする。" },
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "ふかいなねんぱ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手のエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "みらいよち" },
			cost: ["Psychic"],
			effect: { ja: "自分または相手の山札のカードを上から5枚見て、好きな順番に入れ替えて、その山札の上にもどす。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698831,
				tcgplayer: 605944,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698831,
				tcgplayer: 605944,
			},
		},
	],
	rarity: "Common",
	dexId: [177],
}

export default card
