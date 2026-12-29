import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ギャロップ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "勇猛果敢で 誇り 高い。 足先の 毛に サイコパワーを ためて 軽やかに 森を 駆ける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ポニータ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "パステルベール" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員は、特殊状態にならず、受けている特殊状態は、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "30+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568454 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [78],
}

export default card
