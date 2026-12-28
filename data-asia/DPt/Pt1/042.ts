import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ドクケイル" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "めいさいもよう" },
			effect: { ja: "このポケモンは、2つ以上の特殊状態になっている相手のポケモンから、ワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくえんまく" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手をどくにする。次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ケミカルりんぷん" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手がポケパワーまたはポケボディーを持っているなら、相手をやけどとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678629,
				tcgplayer: 607070,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678629,
				tcgplayer: 607070,
			},
		},
	],
	rarity: "Rare",
	dexId: [269],
}

export default card
