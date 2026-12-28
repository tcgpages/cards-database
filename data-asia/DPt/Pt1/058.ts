import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "グラエナ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "ポチエナ" },
	level: 47,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "にげごし" },
			effect: { ja: "このポケモンが特殊状態なら、このポケモンのワザエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "けったく" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "この番に、自分が手札から「サポーター」を出して使っていたなら、20ダメージを追加。" },
		},
		{
			name: { ja: "やけっぱち" },
			damage: "50+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "自分のエネルギーの数が、相手のエネルギーの数より少ないなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678646,
				tcgplayer: 607077,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678646,
				tcgplayer: 607077,
			},
		},
	],
	rarity: "Rare",
	dexId: [262],
}

export default card
