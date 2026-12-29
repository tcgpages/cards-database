import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヒトモシ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "明かりを 灯して 道案内を するように 見せかけながら 生命力を 吸い取っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころばす" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563998,
				tcgplayer: 603597,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563998 },
		},
	],
	rarity: "Common",
	dexId: [607],
}

export default card
