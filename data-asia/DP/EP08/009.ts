import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "モウカザル" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "てんじょうや かべを りようして くうちゅうさっぽうを くりだす。しっぽの ほのおも ぶきの ひとつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒコザル" },
	level: "20",

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "相手をやけどにする。" },
		},
		{
			name: { ja: "くうちゅうさっぽう" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690690,
				tcgplayer: 609361,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690690,
				tcgplayer: 609361,
			},
		},
	],
	rarity: "None",
	dexId: [391],
}

export default card
