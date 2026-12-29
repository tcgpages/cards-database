import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "１まんボルトの でんきを あやつる。 ぜんしんの たいもうが さかだつと ハリのように するどく とがる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 39,

	attacks: [
		{
			name: { ja: "かみなりのキバ" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "らいげき" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーを2個トラッシュしてよい。その場合、このワザのダメージは「90」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698619 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698619,
				tcgplayer: 606843,
			},
		},
	],
	rarity: "Rare",
	dexId: [135],
}

export default card
