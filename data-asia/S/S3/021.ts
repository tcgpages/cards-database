import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "バニプッチ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "暑い 土地では 暮らせない。 冷気を 吐いて 雪を 降らせ 積もった 中に 潜って 眠る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こおらせる" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568726 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [582],
}

export default card
