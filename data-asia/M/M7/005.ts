import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Takumi Wada",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "あごの 力は けたはずれ。 高速で 飛んで すれ違いざまに 相手を かみちぎるのが 得意。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	attacks: [
		{
			name: { ja: "ダメージビート" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×20ダメージ。" },
		},
		{
			name: { ja: "むしのさざめき" },
			damage: 140,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735170 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [469],
}

export default card
