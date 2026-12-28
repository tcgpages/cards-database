import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "プテラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "きょうりゅうじだいの おおぞらを とびまわっていた ポケモン。 のこぎりのような キバを もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ひみつのコハク" },
	level: 44,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "げんしのツメ" },
			effect: { ja: "相手のポケモンがポケパワーを使うたび、その効果の後、そのパワーを使ったポケモンにダメージカウンターを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょうおんぱ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698640,
				tcgplayer: 606815,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698640,
				tcgplayer: 606815,
			},
		},
	],
	rarity: "Rare",
	dexId: [142],
}

export default card
