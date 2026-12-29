import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポンチョを着たピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を 持つ。 ピンチのときに 放電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メガごっこ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札からM進化ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "スパークラッシュ" },
			damage: "60×",
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602178,
				cardmarket: 554088,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
