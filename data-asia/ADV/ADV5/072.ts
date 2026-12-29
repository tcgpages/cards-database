import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "レジスチルex" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	suffix: "ex",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルウェーブ" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手と同じタイプの相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784088 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784088 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [379],
}

export default card
