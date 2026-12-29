import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "光の 点滅で 襲ってきた 敵の 戦意を なくしてしまう。 その すきに 姿を くらますのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いただき" },
			cost: ["Darkness"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602010,
				cardmarket: 553244,
			},
		},
	],
	rarity: "Promo",
	dexId: [686],
}

export default card
