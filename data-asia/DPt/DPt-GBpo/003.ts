import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "フリーザー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "でんせつの とりポケモン。 くうきちゅうの すいぶんを こおらせ ふぶきを つくりだすことが できる。" },
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "するどいくちばし" },
			damage: "30+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
		{
			name: { ja: "れいとうビーム" },
			damage: 50,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678431 },
		},
	],
	rarity: "None",
	dexId: [144],
}

export default card
