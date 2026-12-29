import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: { ja: "岩を 手のひらの 穴に つめて 筋肉の 力で 発射する。 まれに イシツブテを 飛ばす。" },
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Ω（オメガ）バリア" },
			effect: { ja: "このポケモンは、相手が使うトレーナーズの効果を受けない。（ポケモンのどうぐ・スタジアムはのぞく。）" },
		},
		{
			type: "Ability",
			name: { ja: "ロックウォール" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "アームハンマー" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563866,
				tcgplayer: 603697,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563866,
				tcgplayer: 603697,
			},
		},
	],
	rarity: "Rare",
	dexId: [464],
}

export default card
