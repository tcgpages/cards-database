import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "このよの うらがわにある せかいに すんでいると いわれる ポケモン。 こだいの はかばに あらわれる。" },
	stage: "Basic",
	level: 52,

	attacks: [
		{
			name: { ja: "シャドーダイブ" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹に、20ダメージ。コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ざんこくなやいば" },
			damage: "50+",
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698486,
				tcgplayer: 606899,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698486,
				tcgplayer: 606899,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [487],
}

export default card
