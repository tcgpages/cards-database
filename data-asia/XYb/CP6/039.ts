import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "つよい 電気が 大好物で 大きな 発電所 などに しばしば あらわれる。" },
	stage: "Basic",
	level: 35,

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "かみなりパンチ" },
			damage: "30+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。ウラなら、このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562495,
				tcgplayer: 606101,
			},
		},
	],
	rarity: "Common",
	dexId: [125],
}

export default card
