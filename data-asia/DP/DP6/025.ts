import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 45,

	attacks: [
		{
			name: { ja: "スラッシュ" },
			damage: 30,
			cost: [],
			effect: { ja: "次の自分の番、自分は「スラッシュ」を使えない。" },
		},
		{
			name: { ja: "ぶんれつだま" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを1個、自分のベンチポケモンにつけ替える。（自分のベンチポケモンがいないなら、この効果はなくなる。）" },
		},
		{
			name: { ja: "さくれつだま" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分の場のエネルギーを3個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690584,
				tcgplayer: 608204,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 690584,
				tcgplayer: 608204,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [26],
}

export default card
