import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザEX" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ライジングバーン" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、50ダメージを追加。" },
		},
		{
			name: { ja: "りゅうのはどう" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602063,
				cardmarket: 553503,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
