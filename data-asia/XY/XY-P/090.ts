import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "尻尾を 立てて まわりの 様子を 探っていると ときどき 雷が 尻尾に 落ちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 601995,
				cardmarket: 553169,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
