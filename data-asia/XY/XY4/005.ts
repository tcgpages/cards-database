import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "クルミル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "葉っぱを かみ切り 口から 出す 粘着糸で 縫い合わせる。 自分で 服を 作る ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Grass"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563963,
				tcgplayer: 603622,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563963 },
		},
	],
	rarity: "Common",
	dexId: [540],
}

export default card
