import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "伝説の 鳥ポケモンの ひとつ。 飛ぶときに バチバチと なにかの はじけるような 音がする。" },
	stage: "Basic",
	level: 64,

	attacks: [
		{
			name: { ja: "かみなり" },
			damage: 90,
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 170,
			cost: ["Lightning", "Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562496,
				tcgplayer: 606174,
			},
		},
	],
	rarity: "Rare",
	dexId: [145],
}

export default card
