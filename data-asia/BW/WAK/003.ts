import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "マラカッチ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "リズミカルに 体を 揺すると マラカスに 似た 音が 鳴り響き 驚いた ポケモンは 逃げだす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびつく" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567905 },
		},
	],
	rarity: "None",
	dexId: [556],
}

export default card
