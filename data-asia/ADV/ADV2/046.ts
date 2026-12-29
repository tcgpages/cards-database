import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ボスゴドラex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],
	stage: "Stage2",
	evolveFrom: { ja: "コドラ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "つのでえぐる" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "メタルウォーリアー" },
			damage: 50,
			cost: ["Metal", "Metal", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }, { type: "Fighting", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784420,
				tcgplayer: 613533,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784420 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [306],
}

export default card
